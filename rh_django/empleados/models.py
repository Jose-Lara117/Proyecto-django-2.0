from django.db import models
from django.core.validators import MinValueValidator


class Empleado(models.Model):
    idEmpleado = models.AutoField(primary_key=True)
    nombre = models.CharField(max_length=150)
    departamento = models.CharField(max_length=150)
    sueldo = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0.01)])

    def __str__(self):
        return f"{self.nombre} ({self.departamento})"
