import axios from 'axios';

const TOKEN='8071280478:AAFnE0kjHd98oFYx1Nmj27eUxVKA0flp9f8';
const API_URL= `https://api.telegram.org/bot${TOKEN}`;


async function getUpdates(offset) {
    console.log(offset)
    const res=await axios.get(`${API_URL}/getUpdates?offset=${offset}`);
    if(!res.data.result) return "xatolik";
    // console.log(res.data.result)

    for(let update of res.data.result){
        console.log(update);
        const chat_id=update.message.chat.id;
        const text=update.message.text;
        await sendMessage(chat_id,text)
        offset=update.update_id+1;
    }
    setTimeout(()=>getUpdates(offset),1000)
    // const from=res.data.result.at(-1).message.from;
    // const chat=res.data.result.at(-1).message.chat;

    // console.log('from=>',from);
    // console.log('char=>',chat);

}

async function sendMessage(chatId, text) {
  await axios.post(`${API_URL}/sendMessage`, {
    chat_id: chatId,
    text: text,
  });
}

getUpdates(0);