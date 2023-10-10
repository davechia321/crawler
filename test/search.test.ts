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
                queryText: "If you need the cdef version of a method, you can have a def version th",
            });

        console.log("result :: ", res.body)
    })
})