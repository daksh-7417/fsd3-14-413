# GraphQL
- a query language
- alternative of REST API
- single endpoint

## Rest API Problems
- Over fetching (Dummyjson)
- under fetching
- uses different endpoints APIs for different data

## GraphQL have three points
- query -> to read data
- mutation -> insert, update or delete
- subscription -> real time updates (notification)

## Schema : structure of data (record)
it defines what data available and which type of operation you can perform
```
type student {
    id: ID!,
    name: String!,
    email: String,
    rollNumber: String!
}
```
## Types
Int, Float, String, Boolean, ID

## Resolvers
javascript funcitons responsible for providing the data requested by GraphQL.

```
const resolvers = {
    Query:{
        students: ()=>students,
    }
}
```