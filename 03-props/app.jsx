import Card from "./card"
function App() {
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center gap-6 p-6">
            <h1 className="text-2xl font-bold text-slate-800">hello from sajjad Ali</h1>
            <div className="flex flex-wrap items-center justify-center gap-6">
                <Card name="Sajjad" text="im a junior frontend developer " image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOJ4IZbkwwyJD4dq7MObC7x1gpYN0xVkTOV_X9T9ZCMQ&s=10"/>
                <Card name="Mahad" text="im a senior full stack developer" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ73s4EDBPiyHM8zYSlQbHoyS2be5ZldONhUgkwlqvXQ&s=10" />
                <Card name="Waheed" text="im a senior customer sport manager" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTLNk-PAcmmMxnFy56u9hAgzdBbmjh8z2PqK0YCBesGA&s=10" />
            </div>
        </div>
    )
}
export default App