using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Architecture.DB.Migrations
{
    /// <inheritdoc />
    public partial class SocialTableUpdate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Name",
                table: "Social");

            migrationBuilder.AddColumn<string>(
                name: "Address",
                table: "Social",
                type: "nvarchar(max)",
                maxLength: 5000,
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Address",
                table: "Social");

            migrationBuilder.AddColumn<string>(
                name: "Name",
                table: "Social",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");
        }
    }
}
