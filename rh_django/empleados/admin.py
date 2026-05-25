from django.contrib import admin
from .models import Empleado


@admin.register(Empleado)
class EmpleadoAdmin(admin.ModelAdmin):
    list_display = ('idEmpleado', 'nombre', 'departamento', 'sueldo')
    search_fields = ('nombre', 'departamento')
