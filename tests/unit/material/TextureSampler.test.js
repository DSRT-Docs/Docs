import { TextureSampler } from '../../../src/CORE_ENGINE/MATERIAL_SYSTEM/TextureSampler.js';

const mockBackend = {
  createTextureFromSource: jest.fn(async () => ({ tex: 'HANDLE' }))
};

describe('TextureSampler', () => {
  test('should return cached handle on repeated calls', async () => {
    const sampler = new TextureSampler(mockBackend);
    const desc = { source: 'image.png' };

    const t1 = await sampler.get(desc);
    const t2 = await sampler.get(desc);

    expect(t1).toEqual(t2);
    expect(mockBackend.createTextureFromSource).toHaveBeenCalledTimes(1);
  });

  test('should create new texture for different sources', async () => {
    const sampler = new TextureSampler(mockBackend);

    await sampler.get({ source: 'a.png' });
    await sampler.get({ source: 'b.png' });

    expect(mockBackend.createTextureFromSource).toHaveBeenCalledTimes(2);
  });
});
