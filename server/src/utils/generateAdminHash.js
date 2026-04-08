import bcrypt from 'bcryptjs';

const generateHash = async () => {
  const password = '123456';
  const hash = await bcrypt.hash(password, 10);
  console.log('Generated Hash:', hash);
};

generateHash();