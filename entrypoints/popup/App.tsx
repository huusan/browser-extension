import { CreatePlanetMutationForm } from './components/orpc-mutation'
import { ListPlanetsQuery } from './components/orpc-query'
import { EventIteratorQueries } from './components/orpc-stream'
import { client, port } from './lib/orpc'

export default function App() {
  port.onMessage.addListener((msg: any) => {
    if (msg && msg.type === 'requestList') {
      console.log('Received push:', msg.details)
      console.log(msg.details)
    }
  })

  return (
    <div>
      <h1>ORPC Playground</h1>
      <hr />
      <CreatePlanetMutationForm />
      <hr />
      <ListPlanetsQuery />
      <hr />
      <EventIteratorQueries />
    </div>
  )
}
