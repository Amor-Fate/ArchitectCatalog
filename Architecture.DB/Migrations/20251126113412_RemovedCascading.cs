using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Architecture.DB.Migrations
{
    /// <inheritdoc />
    public partial class RemovedCascading : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Buildings_Statuses_StatusId",
                table: "Buildings");

            migrationBuilder.AddColumn<int>(
                name: "BuildingId",
                table: "BuildingCategory",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_BuildingCategory_BuildingId",
                table: "BuildingCategory",
                column: "BuildingId");

            migrationBuilder.AddForeignKey(
                name: "FK_BuildingCategory_Buildings_BuildingId",
                table: "BuildingCategory",
                column: "BuildingId",
                principalTable: "Buildings",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Buildings_Statuses_StatusId",
                table: "Buildings",
                column: "StatusId",
                principalTable: "Statuses",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_BuildingCategory_Buildings_BuildingId",
                table: "BuildingCategory");

            migrationBuilder.DropForeignKey(
                name: "FK_Buildings_Statuses_StatusId",
                table: "Buildings");

            migrationBuilder.DropIndex(
                name: "IX_BuildingCategory_BuildingId",
                table: "BuildingCategory");

            migrationBuilder.DropColumn(
                name: "BuildingId",
                table: "BuildingCategory");

            migrationBuilder.AddForeignKey(
                name: "FK_Buildings_Statuses_StatusId",
                table: "Buildings",
                column: "StatusId",
                principalTable: "Statuses",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
