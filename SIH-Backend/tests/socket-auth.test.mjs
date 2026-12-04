import assert from 'node:assert/strict';
import test from 'node:test';
import { authenticateSocket } from '../src/config/socket-auth.js';

const profile = { id: 'student-a', role: 'student', college_id: 'college-a' };
const services = {
  getUser: async (token) => token === 'valid'
    ? { data: { user: { id: profile.id } } } : { error: new Error('Expired') },
  getProfile: async (id) => {
    assert.equal(id, profile.id);
    return { data: profile };
  },
};

test('socket identity and tenant come from the verified profile', async () => {
  const user = await authenticateSocket({
    auth: { token: 'valid', userId: 'student-b', userRole: 'admin', collegeId: 'college-b' },
  }, services);
  assert.deepEqual(user, { user_id: 'student-a', role: 'student', college_id: 'college-a' });
});

test('valid cookie session is accepted when no explicit token is provided', async () => {
  await assert.doesNotReject(authenticateSocket({
    headers: { cookie: 'other=1; sb-access-token=valid' },
  }, services));
});

test('missing, expired and unscoped sessions are rejected', async () => {
  await assert.rejects(authenticateSocket({ auth: { userId: 'student-a' } }, services));
  await assert.rejects(authenticateSocket({ auth: { token: 'expired' } }, services));
  await assert.rejects(authenticateSocket({ auth: { token: 'valid' } }, {
    ...services, getProfile: async () => ({ data: { ...profile, college_id: null } }),
  }));
});
