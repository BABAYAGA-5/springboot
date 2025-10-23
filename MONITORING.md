# Monitoring

## URLs

- Prometheus: http://localhost:9090
- Grafana: http://localhost:3001 (admin/admin)
- Actuator: http://localhost:8080/actuator/prometheus

## Grafana Dashboards

Import dashboard IDs:
- 4701 (JVM Micrometer)
- 11378 (Spring Boot Stats)
- 12900 (Spring Boot Monitor)

Set variables:
- Application: springboot-backend
- Instance: backend:8080

Query example: `jvm_memory_used_bytes`
