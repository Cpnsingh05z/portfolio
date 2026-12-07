export function downloadResume() {
  const link = document.createElement('a');
  link.href = '/CPN_Singh_Resume.pdf';
  link.download = 'CPN_Singh_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
