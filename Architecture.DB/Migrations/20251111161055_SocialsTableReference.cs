using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Architecture.DB.Migrations
{
    /// <inheritdoc />
    public partial class SocialsTableReference : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameTable(
                name: "Social",
                newName: "Socials");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameTable(
                name: "Socials",
                newName: "Social");
        }
    }
}
