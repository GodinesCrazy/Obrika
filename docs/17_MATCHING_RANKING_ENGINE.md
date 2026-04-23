# Matching and Ranking Engine

## Primera versión
Ranking heurístico, no ML.

## Variables
- categoría compatible,
- comuna/cobertura,
- ETA,
- rating,
- documentos vigentes,
- badges regulatorios,
- tasa de aceptación,
- tasa de cancelación,
- precio mínimo/visita,
- horario disponible.

## Fórmula sugerida inicial
score =
(verification_weight * verification_score) +
(rating_weight * rating_score) +
(distance_weight * proximity_score) +
(eta_weight * eta_score) +
(reliability_weight * reliability_score)

## Regla producto
Mostrar 3 a 5 opciones por defecto.
Evitar listas enormes.
