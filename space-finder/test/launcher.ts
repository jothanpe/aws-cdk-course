import { handler } from '../src/services/spaces/handler';

//handler({} as any, {} as any)

process.env.TABLE_NAME = 'SpaceTable-0a937cc15fe7';
process.env.AWS_REGION = 'us-east-2';
process.env.AWS_PROFILE = 'jothan-ol';


//POST Validation
// handler({
//     httpMethod: 'POST',
//     body: JSON.stringify({
//         location: 'Dublin',
//     }),
// } as any, {} as any)

//GET Validation
// handler({
//     httpMethod: 'GET',
// } as any, {} as any)

//GET Validation with id
handler({
    httpMethod: 'GET',
    queryStringParameters: {
        id: 'bb90a1c4-a1f8-4de4-aa32-38ba3c57b226',
    },
} as any, {} as any)