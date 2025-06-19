export const artifactCreateByEmail = (email) =>{
  return fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/myartifacts?email=${email}`)
  .then(res => res.json())
}