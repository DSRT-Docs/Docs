import { StreamingManager } from '../../../src/CORE_ENGINE/RENDERER_SYSTEM/STREAMING/StreamingManager.js';

describe('StreamingManager', () => {
  test('basic download', async () => {
    const sm = new StreamingManager({ cacheMB: 5 });

    global.fetch = async () => ({
      ok: true,
      body: {
        getReader() {
          let done = false;
          return {
            read() {
              if (done) return Promise.resolve({ done: true });
              done = true;
              return Promise.resolve({
                done: false,
                value: new Uint8Array([1, 2, 3])
              });
            }
          };
        }
      },
      headers: new Map()
    });

    const data = await sm.request('test.bin');
    expect(Array.from(data)).toEqual([1, 2, 3]);
  });

  test('cache hit returns instantly', async () => {
    const sm = new StreamingManager({ cacheMB: 5 });
    sm.cache.set('x', new Uint8Array([9]), 1);

    const result = await sm.request('x');
    expect(result[0]).toBe(9);
  });

  test('cancel request', async () => {
    const sm = new StreamingManager();

    global.fetch = () => new Promise(() => {}); // never resolve

    const promise = sm.request('slow_asset');

    sm.cancel('slow_asset');

    await expect(promise).rejects.toThrow();
  });
});
