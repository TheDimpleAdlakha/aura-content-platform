# Stage 1: Build the application using Maven
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app

# Copy the pom.xml and source code
COPY pom.xml .
COPY src ./src

# Compile and package the application into an executable JAR
RUN mvn clean package -DskipTests

# Stage 2: Create the runtime environment
FROM openjdk:17-jdk-slim
WORKDIR /app

# Copy the compiled JAR file from the build stage
COPY --from=build /app/target/platform-1.0.0.jar app.jar

# Expose the application port
EXPOSE 8080

# Execute the application jar
ENTRYPOINT ["java", "-jar", "app.jar"]
