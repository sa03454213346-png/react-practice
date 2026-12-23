import { useLoaderData } from 'react-router-dom'

// 🧠 GRIND #5 — import ready. Do hisse likhne hain:
//
//   HISSA A (component): const data = useLoaderData()
//                        phir dikhao -> data.name, data.followers, <img src={data.avatar_url} />
//
//   HISSA B (loader, sabse neeche):
//      export const githubInfoLoader = async () => {
//         fetch('https://api.github.com/users/sa03454213346-png') se data lao
//         return response.json()
//      }

function Github() {
  const data=useLoaderData()

  return (
    <section className="min-h-[70vh] grid place-items-center bg-slate-50 px-4 py-16">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 max-w-sm w-full text-center">
        <h1>{data.name}</h1>
        <p>Followers:{data.followers}</p>
      </div>
    </section>
  )
}

export default Github

// HISSA B (loader) yahan likh
export const githubInfoLoader = async () => {
  const response = await fetch('https://api.github.com/users/sa03454213346-png')
  return response.json()
}