using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Architecture.DB.Migrations
{
    /// <inheritdoc />
    public partial class TypeIdInBuildingDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "ImageUrl",
                table: "BuildingDetails",
                newName: "Url");

            migrationBuilder.AddColumn<int>(
                name: "TypeId",
                table: "BuildingDetails",
                type: "int",
                nullable: false,
                defaultValue: 1);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TypeId",
                table: "BuildingDetails");

            migrationBuilder.RenameColumn(
                name: "Url",
                table: "BuildingDetails",
                newName: "ImageUrl");
        }
    }
}
