import { DatabaseTemplate } from "../template/DatabaseTemplate.js";

class MongoDBDatabase extends DatabaseTemplate {
    public loadDriver(): void {
        console.log('Loading MongoDB Database Driver...');
    }
    public validateConfigurations(): void {
        console.log('Validating MongoDB Database Configurations...');
    }
    public establishDBConnection(): void {
        console.log('Establishing MongoDB Database Connection...');
    }
    public postProcess(): void {
        console.log('Post-processing MongoDB Database Connection...');
        console.log('MongoDB Database Connection Established Successfully!');
    }
}

export default MongoDBDatabase;
