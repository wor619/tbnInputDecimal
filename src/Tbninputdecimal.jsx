import { Component, createElement } from "react";

import { HelloWorldSample } from "./components/HelloWorldSample";
import "./ui/Tbninputdecimal.css";

export class Tbninputdecimal extends Component {
    render() {
        return <HelloWorldSample sampleText={this.props.sampleText} />;
    }
}
