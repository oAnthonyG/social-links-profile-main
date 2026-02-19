import ProfileCard from "./components/ProfileCard/ProfileCard"
import avatar from "./assets/avatar-jessica.jpeg"

function App() {

  const profile = [
    {
      img: avatar,
      nome: "Jessica Randall",
      location: "London, United Kingdom",
      cargo: '"Front-end developer and avid reader."',
      socialLinks: [
        { label: "GitHub", url: "https://github.com/oAnthonyG" },
        { label: "Front-end Mentor", url: "https://www.frontendmentor.io/profile/oAnthonyG" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/antthonyg/" },
        { label: "Twitter", url: "#" },
        { label: "Instagram", url: "#" }
      ]
    },
  ]


  return (
    <>
      {profile.map((user) => {
        return <ProfileCard key={user.nome} user={user} />
      })}
    </>
  )
}

export default App
