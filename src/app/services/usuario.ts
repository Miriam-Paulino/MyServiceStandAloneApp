import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Usuario {
  private name:string;
  private birthDate: string;
  private result: string;
  private userBirthDate: string;

  constructor(){
    this.name="Services with Ionic";
    this.birthDate=""
    this.result="####"
    this.userBirthDate="01/01/1800";
  }
  public getName():string{
    return this.name;
  }
  public setName(name:string=""){
    this.name=name;
  }
   public setUserBirthDate(birthDate:string=""){
    if(!this.dateFormatValidation(birthDate)){
      this.result='Formato invalido';
    return;
    }
    this.userBirthDate = birthDate;

    const partes=this.userBirthDate.split('-');
    const anio=parseInt(partes[0],10);
    const mes=parseInt(partes[1],10)-1;
    const dia=parseInt(partes[2],10);
    const fechaNac=new Date(anio,mes,dia)
    const fechaActual=new Date();
    if(fechaNac>fechaActual){
      this.result="La fecha no puede ser futura"
      return;
    }
    const diferenciaMs=fechaActual.getTime()-fechaNac.getTime();
    const livedDays=Math.floor(diferenciaMs/(1000*60*60*24));
    this.result=`Dear ${this.name}, with date of birth ${this.userBirthDate}, has lived ${livedDays} full days`
  }
  public getUserBirthDate():string{
    return this.userBirthDate;
  }
   public getResult():string{
    return this.result;
  }
  public dateFormatValidation(date:string):boolean{
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(date);
  }
}
