/* Минимальный клиент MQTT 3.1.1 поверх WebSocket (wss). Без библиотек.
 * new Mqtt(url, {user, pass, id, keepalive}); m.onmessage = (topic, bytes) => {}; m.onstate = (up, why) => {} */
(function (g) {
  'use strict';
  const enc = new TextEncoder();
  function str(s) { const b = enc.encode(s); const o = new Uint8Array(b.length + 2); o[0] = b.length >> 8; o[1] = b.length & 255; o.set(b, 2); return o; }
  function cat(list) { let n = 0; list.forEach(x => n += x.length); const o = new Uint8Array(n); let k = 0; list.forEach(x => { o.set(x, k); k += x.length; }); return o; }
  function packet(type, body) {
    const len = []; let n = body.length;
    do { let b = n & 127; n >>= 7; if (n) b |= 128; len.push(b); } while (n);
    return cat([new Uint8Array([type]), new Uint8Array(len), body]);
  }
  class Mqtt {
    constructor(url, o) { this.url = url; this.o = o; this.buf = new Uint8Array(0); this.pid = 1; this.up = false; this.subs = []; }
    connect() {
      const o = this.o;
      return new Promise((ok, bad) => {
        let done = false;
        const ws = this.ws = new WebSocket(this.url, ['mqtt']);
        ws.binaryType = 'arraybuffer';
        const fail = why => { if (!done) { done = true; bad(new Error(why)); } };
        ws.onopen = () => {
          let flags = 2;   /* чистый сеанс: телефон не всегда на связи */
          const parts = [str('MQTT'), new Uint8Array([4]), null, new Uint8Array([o.keepalive >> 8, o.keepalive & 255]), str(o.id)];
          if (o.user) { flags |= 0x80; parts.push(str(o.user)); }
          if (o.pass) { flags |= 0x40; parts.push(str(o.pass)); }
          parts[2] = new Uint8Array([flags]);
          ws.send(packet(0x10, cat(parts)));
        };
        ws.onerror = () => fail('network');
        ws.onclose = e => { const was = this.up; this.up = false; clearInterval(this.ping); fail('closed ' + e.code); if (was && this.onstate) this.onstate(false, 'closed'); };
        ws.onmessage = e => {
          const d = new Uint8Array(e.data), n = new Uint8Array(this.buf.length + d.length);
          n.set(this.buf); n.set(d, this.buf.length); this.buf = n;
          for (;;) {
            let i = 1, len = 0, mul = 1;
            for (; i < this.buf.length && i < 5; i++) { len += (this.buf[i] & 127) * mul; mul *= 128; if (!(this.buf[i] & 128)) break; }
            if (i >= this.buf.length || i >= 5) break;
            const start = i + 1;
            if (this.buf.length < start + len) break;
            const type = this.buf[0], body = this.buf.subarray(start, start + len);
            this.buf = this.buf.slice(start + len);
            if ((type >> 4) === 2) {
              if (body[1] !== 0) { fail(body[1] === 4 || body[1] === 5 ? 'auth' : 'refused ' + body[1]); ws.close(); return; }
              this.up = true; done = true;
              this.ping = setInterval(() => { try { ws.send(new Uint8Array([0xC0, 0])); } catch (x) { } }, (o.keepalive - 5) * 1000);
              ok();
              if (this.onstate) this.onstate(true);
            } else if ((type >> 4) === 3) {
              const tl = (body[0] << 8) | body[1], topic = new TextDecoder().decode(body.subarray(2, 2 + tl));
              let k = 2 + tl; const qos = (type >> 1) & 3;
              if (qos) { const id = body.subarray(k, k + 2); k += 2; ws.send(new Uint8Array([0x40, 2, id[0], id[1]])); }
              if (this.onmessage) try { this.onmessage(topic, body.slice(k)); } catch (x) { console.error(x); }
            } else if ((type >> 4) === 9) {
              if (body[2] === 0x80 && this.onstate) this.onstate(true, 'suback');
            }
          }
        };
      });
    }
    id() { this.pid = this.pid % 65535 + 1; return new Uint8Array([this.pid >> 8, this.pid & 255]); }
    subscribe(topic, qos) { this.ws.send(packet(0x82, cat([this.id(), str(topic), new Uint8Array([qos || 0])]))); }
    publish(topic, payload, qos) {
      if (!this.up) return false;
      const p = typeof payload === 'string' ? enc.encode(payload) : payload;
      this.ws.send(packet(qos ? 0x32 : 0x30, cat(qos ? [str(topic), this.id(), p] : [str(topic), p])));
      return true;
    }
    close() { this.up = false; clearInterval(this.ping); try { this.ws.send(new Uint8Array([0xE0, 0])); this.ws.close(); } catch (x) { } }
  }
  g.Mqtt = Mqtt;
})(typeof window !== 'undefined' ? window : globalThis);
