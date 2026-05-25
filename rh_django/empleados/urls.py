from django.urls import path
from . import views

urlpatterns = [
    path('', views.EmpleadoListCreateView.as_view(), name='empleado-list-create'),
    path('<int:idEmpleado>/', views.EmpleadoRetrieveUpdateDestroyView.as_view(), name='empleado-detail'),
]
