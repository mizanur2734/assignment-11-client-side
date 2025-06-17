export const artifactCreateByEmail = (email) =>{
  return fetch(`http://localhost:3000/myartifacts?email=${email}`)
  .then(res => res.json())
}