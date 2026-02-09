window.addEventListener('load', () => {
  const form = document.getElementById('empForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    console.log('ID:', fd.get('id'));
    console.log('Name:', fd.get('name'));
    console.log('Extension:', fd.get('ext'));
    console.log('Email:', fd.get('email'));
    console.log('Department:', fd.get('department').toLowerCase());
  });
});
