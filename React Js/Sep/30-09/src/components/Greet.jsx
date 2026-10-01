import {Component} from 'react';

class Greet extends Component{
  constructor(props){
    super();
    this.props = props;
    this.name = 'Jeevan'
  }
  render(){
    return (
      <>
        {/* <h1>Greetings from class based component Greet</h1> */}
        <h2>Message prop : {this.props.msg}</h2>
      </>
    )
  }
}

export default Greet;
