class Conductor {
	 name: string;
	 dateOfBirth: Date;
   motoLicense: boolean;

	constructor(name: string, dateOfBirth: Date, motoLicense: boolean) {
		this.name = name;
		this.ensureAdult(dateOfBirth);
		this.dateOfBirth = dateOfBirth;
		this.motoLicense = motoLicense;
	}

	// Getters i Setters
	getName(): string {
		return this.name;
	}
	setName(name: string): void {
		this.name = name;
	}

	getDateOfBirth(): Date {
		return this.dateOfBirth;
	}
	setDateOfBirth(dateOfBirth: Date): void {
		this.ensureAdult(dateOfBirth);
		this.dateOfBirth = dateOfBirth;

	}

	hasMotoLicense(): boolean {
		return this.motoLicense;
	}
	setMotoLicense(motoLicense: boolean): void {
		this.motoLicense = motoLicense;
	}

	// Mètode privat per assegurar que és major d'edat
	private ensureAdult(dob: Date): void {
		const today = new Date();
		let age = today.getFullYear() - dob.getFullYear();
		const m = today.getMonth() - dob.getMonth();
		if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
			age--;
		}
		if (age < 18) {
			throw new Error('El conductor ha de ser major de 18 anys');
		}
	}

	// Càlcul d'edat per a la sortida de text
	private static calcAge(dob: Date): number {
		const today = new Date();
		let age = today.getFullYear() - dob.getFullYear();
		const m = today.getMonth() - dob.getMonth();
		if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
			age--;
		}
		return age;
	}

	// Mètode print amb sobrecàrrega per modificar el valor només a la sortida
	print(): string;
	print(name: string): string;
	print(dateOfBirth: Date): string;
	print(motoLicense: boolean): string;
	print(arg?: string | Date | boolean): string {
		const outName = typeof arg === 'string' ? arg : this.name;
		const outDob = arg instanceof Date ? arg : this.dateOfBirth;
		const outMoto = typeof arg === 'boolean' ? arg : this.motoLicense;

		const age = Conductor.calcAge(outDob);
		return `Nom: ${outName}, Edat: ${age}, Pot portar moto: ${outMoto ? 'Sí' : 'No'}`;
	}
}

export { Conductor };
