# Robi's Architectural Website

## Create Migration

dotnet ef migrations add InitialCreate --verbose --project Architecture.DB --startup-project Architecture.Server

## Apply Migration

dotnet ef database update --verbose --project Architecture.DB --startup-project Architecture.Server

# Release Notes:

## DotNet Publish:

dotnet publish -c Release -o ./publish

## React Publish:

npm run build
