/**
 * message: {
 *  text:string,
 *  author:"me"|"ai"
 * }
*/

const chats_items = document.querySelector('.chats_items')

let active_chat = null

let chats = [
    {
        name: "Чат 1",
        messages: []
    },
    {
        name: "Чат 2",
        messages: []
    },
]

// функция для вывода чатов
function render_chats() {
    chats_items.innerHTML = ""
    chats.map((chat) => {
        chats_items.insertAdjacentHTML('beforeend', `
            <div class="chats_item">
                    <div>${chat.name}</div>
                </div>
            `)
    })
}

render_chats()

// функция для изменения активного чата
function change_active_chat(index) {

}

// функция для вывода сообщений из активного чата
function render_messages() {

}










