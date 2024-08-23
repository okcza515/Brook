import { Counter } from './component/Counter';
import "./App.css"

export default function App() {
  return <>
    <h1 class="header">My Application</h1>
    <Counter label={"MyText"}></Counter>
  </>
}