process.env.NODE_ENV = 'test';

import chai from 'chai';
import chaiHttp from 'chai-http';
import server from '../src/main';

chai.use(chaiHttp);
describe('search', () => {
    it('query test ==> ', async () => {
        var res = await chai.request(server)
            .post('/api/query')
            .send({
                queryText: "On further research, I found that the flink functions are executed ",
            });

        console.log("result :: ", res.body)
    })
})