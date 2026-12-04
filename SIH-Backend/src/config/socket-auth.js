export async function authenticateSocket(handshake, { getUser, getProfile }) {
  const token = handshake.auth?.token ||
    handshake.headers?.cookie?.match(/(?:^|;\s*)sb-access-token=([^;]+)/)?.[1];
  if (typeof token !== 'string' || !token) throw new Error('Missing session');

  const { data: session, error: sessionError } = await getUser(token);
  const id = session?.user?.id;
  if (sessionError || !id) throw new Error('Invalid session');

  const { data: profile, error: profileError } = await getProfile(id);
  if (profileError || profile?.id !== id || !profile.role || !profile.college_id) {
    throw new Error('Missing tenant profile');
  }
  return { user_id: id, role: profile.role, college_id: profile.college_id };
}
