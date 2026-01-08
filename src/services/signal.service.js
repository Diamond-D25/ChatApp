// Pseudo-structure (logique)
export const encryptMessage = async (session, text) => {
  return session.encrypt(text);
};

export const decryptMessage = async (session, payload) => {
  return session.decrypt(payload);
};
