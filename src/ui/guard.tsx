import { Component, type ReactNode } from 'react';
import { Btn } from './bits';
/** If one page breaks, the rest of the game and the save carry on. */
export class Guard extends Component<{ children: ReactNode; out: () => void }, { broke: boolean }> {
  state = { broke: false };
  static getDerivedStateFromError() { return { broke: true }; }
  render() { return this.state.broke ? <div className="broke"><h1>This page wouldn’t open</h1><p>Your game is saved, and everything else still works.</p><Btn kind="main" on={this.props.out}>Go somewhere else</Btn></div> : this.props.children; }
}
