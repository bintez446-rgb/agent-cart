export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePrice = (price) => {
  const num = Number(price);
  return !isNaN(num) && num > 0;
};

export const validateStock = (stock) => {
  const num = Number(stock);
  return !isNaN(num) && num >= 0;
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};
