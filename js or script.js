// small helper script
document.addEventListener('DOMContentLoaded', function(){
  const yr = new Date().getFullYear();
  ['year','year2','year3','year4'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = yr;
  });

  // contact form -> mailto (simple static way to "deliver to email")
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent('Website contact from ' + name);
      const bodyLines = [
        'Name: ' + name,
        'Email: ' + email,
        '',
        'Message:',
        message
      ];
      const body = encodeURIComponent(bodyLines.join('\n'));

      // open user's email client to send message to Remegio's email
      const mailto = `mailto:giopacaldocabalidajr.2000@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailto;
    }, false);
  }
});