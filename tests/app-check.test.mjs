import test from 'node:test';
import assert from 'node:assert/strict';
import { configureAppCheck, RECAPTCHA_SITE_KEY, APP_CHECK_HOST } from '../accounts/firebase-config.mjs';

test('production HTTPS initializes Enterprise App Check with public site key and automatic refresh', async () => {
  const app = { id: 'medfolio-test-app' }, calls = [];
  class Provider { constructor(key) { this.key = key; } }
  const sdk = {
    ReCaptchaEnterpriseProvider: Provider,
    initializeAppCheck(actualApp, options) {
      calls.push({actualApp,options});
      return { initialized: true };
    }
  };
  assert.deepEqual(await configureAppCheck(app, {
    hostname: APP_CHECK_HOST, protocol: 'https:', load: async () => sdk
  }), { initialized: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].actualApp, app);
  assert.equal(calls[0].options.provider.key, RECAPTCHA_SITE_KEY);
  assert.equal(calls[0].options.isTokenAutoRefreshEnabled, true);
});

test('local development and unrelated hosts never load production App Check', async () => {
  for (const loc of [
    {hostname:'localhost',protocol:'http:'},
    {hostname:'127.0.0.1',protocol:'http:'},
    {hostname:'preview.example.org',protocol:'https:'},
    {hostname:APP_CHECK_HOST,protocol:'http:'}
  ]) {
    assert.equal(await configureAppCheck({}, {...loc, load: async () => {
      assert.fail('Must not load production SDK on a different or insecure host');
    }}), null);
  }
});

test('failed App Check initialization is not treated as successful', async () => {
  await assert.rejects(configureAppCheck({}, {
    hostname: APP_CHECK_HOST, protocol: 'https:', load: async () => {
      throw new Error('App Check unavailable');
    }
  }), /App Check unavailable/);
});
