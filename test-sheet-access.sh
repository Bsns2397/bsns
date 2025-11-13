#!/bin/bash
# Script de prueba para verificar acceso al Google Sheet

echo "🔍 Probando acceso al Google Sheet..."
echo ""

RESPONSE=$(curl -s "https://sheets.googleapis.com/v4/spreadsheets/18CcLripZYRdxU6XRntKmM2iAt-i2zzsQ_X5fmdY7lII/values/Hoja%201?key=AIzaSyB30h-hIcab0j5EszrxQgPFusQVX1DhWQM")

if echo "$RESPONSE" | grep -q "403"; then
    echo "❌ ERROR: El Google Sheet NO es público"
    echo ""
    echo "Sigue estos pasos:"
    echo "1. Abre el Google Sheet"
    echo "2. Clic en 'Compartir'"
    echo "3. Cambia a 'Cualquier persona con el enlace'"
    echo "4. Rol: 'Lector'"
elif echo "$RESPONSE" | grep -q "values"; then
    echo "✅ ÉXITO: El Google Sheet es accesible"
    echo ""
    echo "Datos encontrados:"
    echo "$RESPONSE" | head -20
else
    echo "⚠️  Respuesta inesperada:"
    echo "$RESPONSE" | head -20
fi
