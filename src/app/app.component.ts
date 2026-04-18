import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  solicitudes:any[] = [];

  form = this.fb.group({
    nombre:['', Validators.required],
    dni:['', Validators.required],
    email:['', [Validators.required, Validators.email]],
    telefono:['', Validators.required]
  });

  constructor(private fb:FormBuilder){}

  registrar(){
    if(this.form.valid){
      this.solicitudes.push({...this.form.value, estado:'Pendiente'});
      this.form.reset();
    }
  }

  verificar(i:number){ this.solicitudes[i].estado='Verificado'; }
  aprobar(i:number){ this.solicitudes[i].estado='Aprobado'; }
  rechazar(i:number){ this.solicitudes[i].estado='Rechazado'; }
}
