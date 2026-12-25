const API_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';
const GET_DATA_URL = `${API_URL}/data`;
const SEND_DATA_URL = `${API_URL}/`;

const getData = () =>
  fetch(GET_DATA_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось загрузить фотографии');
      }

      return response.json();
    });

const sendData = (body) =>
  fetch(SEND_DATA_URL, {
    method: 'POST',
    body,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось отправить данные');
      }

      return response;
    });

export { getData, sendData };
