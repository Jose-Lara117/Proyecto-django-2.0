from rest_framework import serializers
from .models import Empleado
from decimal import Decimal


class EmpleadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Empleado
        fields = ('idEmpleado', 'nombre', 'departamento', 'sueldo')
        read_only_fields = ('idEmpleado',)

    def validate_nombre(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("El nombre es obligatorio.")
        return value.strip()

    def validate_departamento(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("El departamento es obligatorio.")
        return value.strip()

    def validate_sueldo(self, value):
        try:
            v = Decimal(value)
        except Exception:
            raise serializers.ValidationError("Sueldo debe ser un número decimal válido.")
        if v <= 0:
            raise serializers.ValidationError("Sueldo debe ser mayor que 0.")
        return v
from rest_framework import serializers
from .models import Empleado
from decimal import Decimal


class EmpleadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Empleado
        fields = ('idEmpleado', 'nombre', 'departamento', 'sueldo')
        read_only_fields = ('idEmpleado',)

    def validate_nombre(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("El nombre es obligatorio.")
        return value.strip()

    def validate_departamento(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError("El departamento es obligatorio.")
        return value.strip()

    def validate_sueldo(self, value):
        try:
            v = Decimal(value)
        except Exception:
            raise serializers.ValidationError("Sueldo debe ser un número decimal válido.")
        if v <= 0:
            raise serializers.ValidationError("Sueldo debe ser mayor que 0.")
        return v
