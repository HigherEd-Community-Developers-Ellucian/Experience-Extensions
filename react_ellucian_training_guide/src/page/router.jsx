import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './Home';

const RouterPage = (props) => {
    return (
        <Router basename={props.pageInfo.basePath}>
            <Switch>
                <Route path='/'>
                    <Home {...props} />
                </Route>
            </Switch>
        </Router>
    );
};

export default RouterPage;
