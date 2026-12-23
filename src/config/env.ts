import "dotenv/config"

const DB_URL= process.env.DATABASE_URL
if(!DB_URL){
	throw new Error("Can't Load DB URL!")
}
export const env = {
	is_production: process.env.NODE_ENV === "production",
	port: Number(process.env.PORT ?? 9000),
	connection_string: DB_URL,
}
