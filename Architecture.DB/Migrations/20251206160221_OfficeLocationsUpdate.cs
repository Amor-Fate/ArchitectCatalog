using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Architecture.DB.Migrations
{
    /// <inheritdoc />
    public partial class OfficeLocationsUpdate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_OfficeLocation",
                table: "OfficeLocation");

            migrationBuilder.RenameTable(
                name: "OfficeLocation",
                newName: "OfficeLocations");

            migrationBuilder.AddPrimaryKey(
                name: "PK_OfficeLocations",
                table: "OfficeLocations",
                column: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_OfficeLocations",
                table: "OfficeLocations");

            migrationBuilder.RenameTable(
                name: "OfficeLocations",
                newName: "OfficeLocation");

            migrationBuilder.AddPrimaryKey(
                name: "PK_OfficeLocation",
                table: "OfficeLocation",
                column: "Id");
        }
    }
}
