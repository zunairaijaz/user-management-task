import { ApolloProvider } from '@apollo/client';
import { ConfigProvider } from 'antd';
// import client from './providers/apollo';
import client from './app/providers/apollo';
// import UserPage from '../pages/users/UserPage';
import UserPage from './pages/users/userPages';
import './shared/config/theme.css';

const App = () => (
  <ApolloProvider client={client}>
    <ConfigProvider>
      <UserPage />
    </ConfigProvider>
  </ApolloProvider>
);

export default App;

