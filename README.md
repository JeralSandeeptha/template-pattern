# Template Design Pattern

defines the skeleton of an algorithm in a base class but allows subclasses to override specific steps without changing the overall structure

```mermaid
classDiagram

%% Abstract Template
class DatabaseTemplate {
    <<abstract>>
    +connect() void
    +loadDriver() void*
    +validateConfigurations() void*
    +establishDBConnection() void*
    +postProcess() void*
}

%% Concrete Implementations
class MySQLDatabase {
    +loadDriver() void
    +validateConfigurations() void
    +establishDBConnection() void
    +postProcess() void
}

class MongoDBDatabase {
    +loadDriver() void
    +validateConfigurations() void
    +establishDBConnection() void
    +postProcess() void
}

%% Client
class Client {
    const sqlDatabase = new MySQLDatabase();
    sqlDatabase.connect();
}

%% Relationships
DatabaseTemplate <|-- MySQLDatabase : extends
DatabaseTemplate <|-- MongoDBDatabase : extends

Client --> DatabaseTemplate : uses
```
