export abstract class DatabaseTemplate {

    public abstract loadDriver(): void;
    public abstract validateConfigurations(): void;
    public abstract establishDBConnection(): void;
    public abstract postProcess(): void;

    // Template method that defines the steps to connect to a database
    // so when the user wants to connect to a database, they just need to call this method and the steps will be executed in the correct order
    // all the databases follow the same steps to connect to a database, so we can define the steps in this method and the subclasses will implement the details of each step
    public connect(): void {
        this.loadDriver();
        this.validateConfigurations();
        this.establishDBConnection();
        this.postProcess();
    }
}