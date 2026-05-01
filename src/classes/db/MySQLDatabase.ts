import { DatabaseTemplate } from "../template/DatabaseTemplate.js";

class MySQLDatabase extends DatabaseTemplate {
    public loadDriver(): void {
        console.log('Loading MySQL Database Driver...');
    }
    public validateConfigurations(): void {
        console.log('Validating MySQL Database Configurations...');
    }
    public establishDBConnection(): void {
        console.log('Establishing MySQL Database Connection...');
    }
    public postProcess(): void {
        console.log('Post-processing MySQL Database Connection...');
        console.log('MySQL Database Connection Established Successfully!');
    }
}

export default MySQLDatabase;
