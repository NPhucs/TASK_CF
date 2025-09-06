// Hàm khởi tạo chế độ khi trang được tải
document.addEventListener('DOMContentLoaded', () => {
  const theme = localStorage.getItem('theme') || 'light-mode'; // Mặc định là light-mode nếu không có giá trị
  document.body.classList.add(theme);
});

// Hàm chuyển đổi giữa chế độ sáng và tối
function toggleMode() {
  const body = document.body;
  const isLightMode = body.classList.contains('light-mode');
  
  // Chuyển đổi lớp CSS
  body.classList.toggle('light-mode', !isLightMode);
  body.classList.toggle('dark-mode', isLightMode);
  
  // Lưu trạng thái vào localStorage
  const newTheme = isLightMode ? 'dark-mode' : 'light-mode';
  localStorage.setItem('theme', newTheme);
}