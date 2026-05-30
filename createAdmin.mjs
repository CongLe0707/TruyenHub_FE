import pg from 'pg';
const { Client } = pg;

async function run() {
  const adminUser = 'admin';
  const adminPass = '123';

  console.log(`Đang đăng ký tài khoản với username: ${adminUser}...`);
  // 1. Call API to register the user
  try {
    const res = await fetch('http://localhost:8080/api/user/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: {
          userName: admin99,
          email: 'admin@truyenhub.com',
          numberPhone: '0123456789',
          password: 123
        }
      })
    });
    const result = await res.json();
    console.log('Phản hồi từ API:', result);
    // Continue even if user already exists (to update role anyway)
  } catch (err) {
    console.error('Lỗi khi gọi API đăng ký:', err);
  }

  // 2. Connect to DB and update role to 'admin'
  console.log('Đang kết nối đến CSDL PostgreSQL để phân quyền admin...');
  const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'truyenhub',
    password: '12345',
    port: 5432,
  });

  try {
    await client.connect();
    const updateRes = await client.query(`UPDATE users SET role = 'admin' WHERE user_name = $1`, [adminUser]);
    if (updateRes.rowCount > 0) {
      console.log('✅ Đã cấp quyền ADMIN thành công cho tài khoản:', adminUser);
    } else {
      console.log('⚠️ Không tìm thấy tài khoản trong Database để cập nhật quyền.');
    }
  } catch (err) {
    console.error('Lỗi Database:', err);
  } finally {
    await client.end();
  }
}

run();
