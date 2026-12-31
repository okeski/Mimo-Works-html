function showMessages() {
  const bodyElement = document.getElementById('parent')
  let paragraph = document.createElement('p');
  paragraph.innerHTML = 'Meg: Movie later?';
  bodyElement.appendChild(paragraph);
}