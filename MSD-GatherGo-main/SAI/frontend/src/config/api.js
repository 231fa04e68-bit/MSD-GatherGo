export const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5002';

export const getProfileImageUrl = (user) => {
  if (user?.profilePicture) {
    return user.profilePicture.startsWith('http')
      ? user.profilePicture
      : `${API_BASE}${user.profilePicture}`;
  }
  const name = encodeURIComponent(user?.name || 'User');
  return `https://ui-avatars.com/api/?name=${name}&background=db2777&color=fff&size=200`;
};

export const toSessionUser = (user) => ({
  id: user._id || user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  profilePicture: user.profilePicture
});
