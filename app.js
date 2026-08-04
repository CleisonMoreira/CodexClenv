const dialog = document.querySelector('#action-dialog');
const dialogTitle = document.querySelector('#dialog-title');

function openDialog(title) {
  dialogTitle.textContent = title;
  dialog.showModal();
}

document.querySelector('#new-order').addEventListener('click', () => openDialog('Novo pedido'));
document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => openDialog(`Novo cadastro: ${button.dataset.action}`));
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-ok').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
