interface AuthDataObject {
	name?: string
	email?: string
	address: string
	lasttime: number
	created: number

	account?: string
}

interface DataAccessParam {
	filter: any
	update: any
}